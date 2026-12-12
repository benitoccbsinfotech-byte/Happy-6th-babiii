import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { siteConfig } from './config/siteConfig';
import {
  getCountdownToTarget,
  getRelationshipElapsed,
} from './utils/timeManila';
import { FloatingPetals, PaperBackdrop } from './components/PaperBackdrop';
import { CountdownGate } from './components/CountdownGate';
import { EnvelopeOpener } from './components/EnvelopeOpener';
import { HeroSection } from './components/HeroSection';
import { RelationshipCounter } from './components/RelationshipCounter';
import { MonthsaryLetter } from './components/MonthsaryLetter';
import { SecretLetterModal } from './components/SecretLetterModal';
import { FinalSurprise } from './components/FinalSurprise';
import { PreviewControls, PreviewStage } from './components/PreviewControls';

function getInitialStage(isTargetUnlocked: boolean): PreviewStage {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'main';
    }
    if (siteConfig.developerPreviewMode) {
      const previewParam = params.get('preview');
      if (previewParam === 'countdown' || previewParam === 'envelope' || previewParam === 'main') {
        return previewParam;
      }
      return 'envelope';
    }
  }
  return isTargetUnlocked ? 'envelope' : 'countdown';
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [now, setNow] = useState<Date>(() => new Date());
  const initialCountdown = getCountdownToTarget(now, siteConfig.monthsaryDate);

  const [stage, setStage] = useState<PreviewStage>(() =>
    getInitialStage(initialCountdown.isUnlocked)
  );
  const [secretModalOpen, setSecretModalOpen] = useState(false);
  const [finaleRevealed, setFinaleRevealed] = useState(false);

  // Tick every second for accurate Asia/Manila countdown and relationship counter
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdown = getCountdownToTarget(now, siteConfig.monthsaryDate);
  const elapsed = getRelationshipElapsed(siteConfig.relationshipStartDate, now);

  // Automatically unlock from countdown -> envelope when December 13, 2026 12:00 AM PHT arrives
  useEffect(() => {
    if (!siteConfig.developerPreviewMode && countdown.isUnlocked && stage === 'countdown') {
      setStage('envelope');
    }
  }, [countdown.isUnlocked, stage]);

  const handleOpenEnvelope = () => {
    setStage('main');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="relative min-h-screen bg-cream text-espresso selection:bg-blush/30">
      <PaperBackdrop />
      <FloatingPetals dense={finaleRevealed} />

      <AnimatePresence mode="wait">
        {stage === 'countdown' && (
          <motion.div
            key="stage-countdown"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.6 }}
          >
            <CountdownGate countdown={countdown} />
          </motion.div>
        )}

        {stage === 'envelope' && (
          <motion.div
            key="stage-envelope"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.65 }}
          >
            <EnvelopeOpener onOpenComplete={handleOpenEnvelope} />
          </motion.div>
        )}

        {stage === 'main' && (
          <motion.main
            key="stage-main"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <HeroSection />
            <RelationshipCounter elapsed={elapsed} />
            <MonthsaryLetter onOpenSecretLetter={() => setSecretModalOpen(true)} />
            <FinalSurprise
              isRevealed={finaleRevealed}
              onRevealChange={setFinaleRevealed}
            />
          </motion.main>
        )}
      </AnimatePresence>

      <SecretLetterModal
        isOpen={secretModalOpen}
        onClose={() => setSecretModalOpen(false)}
      />

      {siteConfig.developerPreviewMode && (
        <PreviewControls
          currentStage={stage}
          onSelectStage={(nextStage) => {
            setStage(nextStage);
            setFinaleRevealed(false);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
        />
      )}
    </div>
  );
}
