import { useState, useEffect, useCallback, useRef } from "react";
import { Widget } from "./Widget";
import { Play, Pause, Volume2, VolumeX, Timer } from "lucide-react";
import type { Widget as WidgetType } from "@shared/schema";

interface MusicWidgetProps {
  widget: WidgetType;
  onUpdate: (id: string, updates: Partial<WidgetType>) => void;
  onRemove: (id: string) => void;
  onFocus: (id: string) => void;
  zIndex: number;
}

const soundScapes = [
  { id: "lofi", name: "Lo-Fi Beats", color: "210", freq: 220, type: "sine" as OscillatorType },
  { id: "rain", name: "Rain", color: "200", freq: 0, type: "sine" as OscillatorType },
  { id: "forest", name: "Forest", color: "130", freq: 440, type: "sine" as OscillatorType },
  { id: "ocean", name: "Ocean Waves", color: "190", freq: 110, type: "sine" as OscillatorType },
  { id: "fire", name: "Fireplace", color: "25", freq: 0, type: "sine" as OscillatorType },
  { id: "white", name: "White Noise", color: "0", freq: 0, type: "sine" as OscillatorType },
];

const focusTimes = [5, 15, 25, 45, 60];

export function MusicWidget({ widget, onUpdate, onRemove, onFocus, zIndex }: MusicWidgetProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedSound, setSelectedSound] = useState(soundScapes[0]);
  const [isMuted, setIsMuted] = useState(false);
  const [focusTime, setFocusTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [visualizer, setVisualizer] = useState<number[]>(Array(12).fill(0.3));
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null);

  const startAudio = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    
    gainNodeRef.current = ctx.createGain();
    gainNodeRef.current.gain.value = isMuted ? 0 : 0.1;
    gainNodeRef.current.connect(ctx.destination);

    if (selectedSound.id === "white" || selectedSound.id === "rain" || selectedSound.id === "fire") {
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      noiseNodeRef.current = ctx.createBufferSource();
      noiseNodeRef.current.buffer = buffer;
      noiseNodeRef.current.loop = true;
      
      const filter = ctx.createBiquadFilter();
      filter.type = selectedSound.id === "rain" ? "lowpass" : selectedSound.id === "fire" ? "bandpass" : "highpass";
      filter.frequency.value = selectedSound.id === "rain" ? 400 : selectedSound.id === "fire" ? 200 : 8000;
      
      noiseNodeRef.current.connect(filter);
      filter.connect(gainNodeRef.current);
      noiseNodeRef.current.start();
    } else {
      oscillatorRef.current = ctx.createOscillator();
      oscillatorRef.current.type = "sine";
      oscillatorRef.current.frequency.value = selectedSound.freq;
      
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.1;
      lfoGain.gain.value = 20;
      lfo.connect(lfoGain);
      lfoGain.connect(oscillatorRef.current.frequency);
      lfo.start();
      
      oscillatorRef.current.connect(gainNodeRef.current);
      oscillatorRef.current.start();
    }
  }, [selectedSound, isMuted]);

  const stopAudio = useCallback(() => {
    try {
      oscillatorRef.current?.stop();
      noiseNodeRef.current?.stop();
    } catch (e) {}
    oscillatorRef.current = null;
    noiseNodeRef.current = null;
  }, []);

  useEffect(() => {
    if (isPlaying) {
      startAudio();
    } else {
      stopAudio();
    }
    return () => stopAudio();
  }, [isPlaying, startAudio, stopAudio]);

  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = isMuted ? 0 : 0.1;
    }
  }, [isMuted]);

  useEffect(() => {
    if (isPlaying) {
      stopAudio();
      startAudio();
    }
  }, [selectedSound]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setVisualizer(prev => prev.map(() => 0.2 + Math.random() * 0.8));
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (focusTime && timeLeft > 0 && isPlaying) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsPlaying(false);
            setFocusTime(null);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [focusTime, timeLeft, isPlaying]);

  const handleTitleChange = useCallback((title: string) => {
    onUpdate(widget.id, { title });
  }, [widget.id, onUpdate]);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const handleSelectSound = useCallback((sound: typeof soundScapes[0]) => {
    setSelectedSound(sound);
  }, []);

  const handleSetFocus = useCallback((minutes: number) => {
    setFocusTime(minutes);
    setTimeLeft(minutes * 60);
    setIsPlaying(true);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <Widget
      widget={widget}
      onUpdate={onUpdate}
      onRemove={onRemove}
      onFocus={onFocus}
      zIndex={zIndex}
      title={widget.title || "Focus Sounds"}
      onTitleChange={handleTitleChange}
    >
      <div className="flex flex-col h-full p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={handleTogglePlay}
              className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200"
              style={{
                background: isPlaying
                  ? `linear-gradient(135deg, hsl(${selectedSound.color} 60% 45%), hsl(${selectedSound.color} 70% 40%))`
                  : "rgba(255, 255, 255, 0.05)",
                boxShadow: isPlaying ? `0 0 20px hsl(${selectedSound.color} 60% 40% / 0.5)` : "none",
              }}
              data-testid="button-play"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-white" />
              ) : (
                <Play className="w-5 h-5 text-white/70 ml-0.5" />
              )}
            </button>
            <div>
              <div className="text-sm font-medium text-white/80">{selectedSound.name}</div>
              {focusTime && timeLeft > 0 && (
                <div className="text-xs" style={{ color: `hsl(${selectedSound.color} 60% 60%)` }}>
                  {formatTime(timeLeft)} remaining
                </div>
              )}
            </div>
          </div>
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:bg-white/5"
            data-testid="button-mute"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        <div
          className="h-10 flex items-end justify-center gap-0.5 mb-4 px-4"
          style={{ opacity: isPlaying ? 1 : 0.3 }}
        >
          {visualizer.map((height, i) => (
            <div
              key={i}
              className="w-2 rounded-full transition-all duration-150"
              style={{
                height: `${height * 100}%`,
                background: `linear-gradient(180deg, hsl(${selectedSound.color} 60% 50%), hsl(${selectedSound.color} 70% 40%))`,
                boxShadow: isPlaying ? `0 0 8px hsl(${selectedSound.color} 60% 50% / 0.5)` : "none",
              }}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-1.5 mb-4">
          {soundScapes.map((sound) => (
            <button
              key={sound.id}
              onClick={() => handleSelectSound(sound)}
              className="px-2 py-2 rounded-lg text-xs transition-all duration-200"
              style={{
                background: selectedSound.id === sound.id
                  ? `hsl(${sound.color} 40% 15% / 0.6)`
                  : "rgba(255, 255, 255, 0.03)",
                border: selectedSound.id === sound.id
                  ? `1px solid hsl(${sound.color} 50% 40% / 0.4)`
                  : "1px solid transparent",
                color: selectedSound.id === sound.id
                  ? `hsl(${sound.color} 60% 70%)`
                  : "rgba(255, 255, 255, 0.5)",
              }}
              data-testid={`sound-${sound.id}`}
            >
              {sound.name}
            </button>
          ))}
        </div>

        <div className="border-t pt-3" style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}>
          <div className="flex items-center gap-2 mb-2">
            <Timer className="w-3.5 h-3.5 text-white/30" />
            <span className="text-xs text-white/40">Focus Timer</span>
          </div>
          <div className="flex gap-1.5">
            {focusTimes.map((mins) => (
              <button
                key={mins}
                onClick={() => handleSetFocus(mins)}
                className="flex-1 py-1.5 rounded-md text-xs transition-all duration-200"
                style={{
                  background: focusTime === mins
                    ? `hsl(${selectedSound.color} 40% 20% / 0.5)`
                    : "rgba(255, 255, 255, 0.03)",
                  color: focusTime === mins
                    ? `hsl(${selectedSound.color} 60% 70%)`
                    : "rgba(255, 255, 255, 0.4)",
                }}
                data-testid={`focus-${mins}`}
              >
                {mins}m
              </button>
            ))}
          </div>
        </div>
      </div>
    </Widget>
  );
}
