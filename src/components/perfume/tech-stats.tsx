'use client';

import { Progress } from "@/components/ui/progress";
import { Signal, SignalHigh, SignalLow, SignalMedium, WifiOff } from 'lucide-react';
import { Card } from "../ui/card";
import { useTranslation } from "../providers/language-provider";

interface TechStatsProps {
  longevity: number;
  sillage: number;
  notes: {
    top: string;
    heart: string;
    base:string;
  };
}

export function TechStats({ longevity, sillage, notes }: TechStatsProps) {
  const { t } = useTranslation();
  
  const SillageIcon = () => {
    switch(sillage) {
      case 1: return <SignalLow className="h-5 w-5" />;
      case 2: return <SignalMedium className="h-5 w-5" />;
      case 3: return <SignalHigh className="h-5 w-5" />;
      case 4: return <Signal className="h-5 w-5" />;
      case 5: return <Signal className="h-5 w-5" />;
      default: return <WifiOff className="h-5 w-5" />;
    }
  }

  return (
    <Card className="space-y-6 rounded-lg border border-primary/30 p-6 bg-card/30 backdrop-blur-sm">
        <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 border border-primary/20 rounded-md bg-background/30">
                <p className="text-sm font-luxury uppercase tracking-widest text-accent">{t('productDetails.techStats.top')}</p>
                <p className="text-xs text-muted-foreground mt-1 h-8">{t(notes.top)}</p>
            </div>
            <div className="text-center p-3 border border-primary/20 rounded-md bg-background/30">
                <p className="text-sm font-luxury uppercase tracking-widest text-accent">{t('productDetails.techStats.heart')}</p>
                <p className="text-xs text-muted-foreground mt-1 h-8">{t(notes.heart)}</p>
            </div>
            <div className="text-center p-3 border border-primary/20 rounded-md bg-background/30">
                <p className="text-sm font-luxury uppercase tracking-widest text-accent">{t('productDetails.techStats.base')}</p>
                <p className="text-xs text-muted-foreground mt-1 h-8">{t(notes.base)}</p>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-6 pt-4 border-t border-primary/20">
            <div>
                <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-luxury uppercase tracking-widest text-accent">{t('productDetails.techStats.longevity')}</p>
                    <p className="text-xs font-mono text-muted-foreground">{longevity}/5</p>
                </div>
                <Progress value={longevity * 20} className="h-3 bg-primary/20 [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-accent" />
            </div>
            <div>
                <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-luxury uppercase tracking-widest text-accent">{t('productDetails.techStats.sillage')}</p>
                    <div className="text-accent flex items-center gap-1">
                        <SillageIcon />
                    </div>
                </div>
                <div className="h-3 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className={`h-full w-full rounded-sm ${i < sillage ? 'bg-gradient-to-r from-primary to-accent' : 'bg-primary/20'}`} />
                    ))}
                </div>
            </div>
        </div>
    </Card>
  );
}
