'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from './ui/card';
import type { AnimeStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

interface PlaylistProps {
  statuses: AnimeStatus[];
  currentStatusId: number;
  onSelect: (id: number) => void;
}

export function Playlist({ statuses, currentStatusId, onSelect }: PlaylistProps) {
  return (
    <div className="w-full max-w-4xl">
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {statuses.map((status) => (
            <CarouselItem key={status.id} className="basis-1/3 md:basis-1/4 lg:basis-1/5">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-1"
                onClick={() => onSelect(status.id)}
              >
                <Card className={cn(
                  "overflow-hidden cursor-pointer border-2 border-transparent transition-all",
                  currentStatusId === status.id ? "border-accent shadow-lg shadow-accent/20" : "hover:border-primary"
                )}>
                  <CardContent className="p-0">
                    <Image
                      src={status.thumbnailUrl}
                      alt={status.animeName}
                      width={240}
                      height={135}
                      className="aspect-video object-cover w-full h-auto"
                      data-ai-hint="anime thumbnail"
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="text-white" />
        <CarouselNext className="text-white" />
      </Carousel>
    </div>
  );
}
