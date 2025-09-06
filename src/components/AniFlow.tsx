'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useToast } from "@/hooks/use-toast";
import type { AnimeStatus } from '@/lib/types';
import { getAestheticSuggestions } from '@/app/actions';
import { VideoPlayer } from './VideoPlayer';
import { Playlist } from './Playlist';
import ParticleBackground from './ParticleBackground';

interface AniFlowProps {
  initialStatuses: AnimeStatus[];
}

export function AniFlow({ initialStatuses }: AniFlowProps) {
  const { toast } = useToast();
  const [statuses, setStatuses] = useState(initialStatuses);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  
  const [aesthetics, setAesthetics] = useState({
    glowColor: 'hsl(285 100% 50%)',
    particleStyle: 'default',
  });
  const [isLoadingAesthetics, setIsLoadingAesthetics] = useState(false);

  const currentStatus = useMemo(() => statuses[currentIndex], [statuses, currentIndex]);

  useEffect(() => {
    if (!currentStatus) return;
    setIsLoadingAesthetics(true);
    getAestheticSuggestions(currentStatus.animeName)
      .then(setAesthetics)
      .catch(err => {
        console.error(err);
        toast({
          variant: "destructive",
          title: "AI Error",
          description: "Could not get aesthetic suggestions.",
        });
      })
      .finally(() => setIsLoadingAesthetics(false));
  }, [currentStatus, toast]);

  const playNext = useCallback(() => {
    if (isShuffle) {
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * statuses.length);
      } while (statuses.length > 1 && nextIndex === currentIndex);
      setCurrentIndex(nextIndex);
    } else {
      setCurrentIndex((prev) => (prev + 1) % statuses.length);
    }
  }, [isShuffle, statuses.length, currentIndex]);

  const playPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + statuses.length) % statuses.length);
  }, [statuses.length]);

  const handleSelectStatus = (id: number) => {
    const newIndex = statuses.findIndex(s => s.id === id);
    if (newIndex !== -1) {
      setCurrentIndex(newIndex);
    }
  };

  const toggleShuffle = () => setIsShuffle(prev => !prev);
  const toggleRepeat = () => setIsRepeat(prev => !prev);

  if (!currentStatus) {
    return <div className="text-2xl font-bold">No anime status available.</div>
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full flex flex-col items-center gap-8"
    >
      <ParticleBackground key={currentStatus.id} color={aesthetics.glowColor} style={aesthetics.particleStyle} />
      <h1 className="text-5xl font-headline font-extrabold text-glow">AniFlow</h1>
      
      <VideoPlayer
        key={currentStatus.id}
        currentStatus={currentStatus}
        onNext={playNext}
        onPrev={playPrev}
        isShuffle={isShuffle}
        toggleShuffle={toggleShuffle}
        isRepeat={isRepeat}
        toggleRepeat={toggleRepeat}
        glowColor={aesthetics.glowColor}
      />
      
      <Playlist 
        statuses={statuses} 
        currentStatusId={currentStatus.id} 
        onSelect={handleSelectStatus} 
      />

    </motion.div>
  );
}
