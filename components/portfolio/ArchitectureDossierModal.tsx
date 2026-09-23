'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, Cpu, Database, Network, ShieldCheck } from 'lucide-react';
import { sound } from '@/lib/sound';
import styles from './ArchitectureDossierModal.module.css';

interface ArchitectureDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ArchitectureDossierModal({
  isOpen,
  onClose,
}: ArchitectureDossierModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    sound.playHum(440);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sound.playHum(300);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    sound.playHum(300);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="architecture-modal-title"
        >
          <motion.div
            className={styles.modal}
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={styles.header}>
              <div className={styles.headerTitle}>
                <div className={styles.headerEyebrow}>
                  <span className={styles.headerEyebrowDot} />
                  <span>Technical Dossier // Production Incident 01</span>
                </div>
                <h3 id="architecture-modal-title" className={styles.headerHeading}>
                  AVS College High-Traffic Result Architecture
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className={styles.closeButton}
                aria-label="Close architecture dossier"
              >
                <span>ESC</span>
                <X size={15} />
              </button>
            </div>

            {/* Content */}
            <div className={styles.content}>
              {/* Top Key Metrics */}
              <div className={styles.metricsBar}>
                <div className={styles.metricCard}>
                  <span className={styles.metricValue}>3,000+</span>
                  <span className={styles.metricLabel}>Peak Concurrent Students</span>
                </div>
                <div className={styles.metricCard}>
                  <span className={styles.metricValue}>142,000</span>
                  <span className={styles.metricLabel}>Hits in 30 Minutes</span>
                </div>
                <div className={styles.metricCard}>
                  <span className={styles.metricValue}>18ms</span>
                  <span className={styles.metricLabel}>Optimized Query Latency</span>
                </div>
                <div className={styles.metricCard}>
                  <span className={styles.metricValue} style={{ color: '#5eead4' }}>0</span>
                  <span className={styles.metricLabel}>502 / 504 Gateway Errors</span>
                </div>
              </div>

              {/* Pipeline Architecture Diagram */}
              <div>
                <div className={styles.sectionTitle}>
                  <Network size={14} style={{ color: '#e54832' }} />
                  <span>End-to-End Query &amp; Cache Pipeline</span>
                </div>
                <div className={styles.pipelineGrid}>
                  <div className={styles.pipelineStep}>
                    <span className={styles.stepNumber}>LAYER 01 // INGRESS</span>
                    <h4 className={styles.stepTitle}>Cloudflare Edge &amp; SSL</h4>
                    <p className={styles.stepDescription}>
                      DDoS mitigation, rate-limiting per student IP, and instant static asset SSL termination at edge PoPs.
                    </p>
                  </div>

                  <div className={styles.pipelineStep}>
                    <span className={styles.stepNumber}>LAYER 02 // REVERSE PROXY</span>
                    <h4 className={styles.stepTitle}>Nginx Micro-Caching</h4>
                    <p className={styles.stepDescription}>
                      Micro-caching on static assets, Gzip compression, and HTTP/2 multiplexing protecting backend workers.
                    </p>
                  </div>

                  <div className={styles.pipelineStep}>
                    <span className={styles.stepNumber}>LAYER 03 // APP RUNTIME</span>
                    <h4 className={styles.stepTitle}>PHP-FPM Worker Pool</h4>
                    <p className={styles.stepDescription}>
                      Persistent MySQL connection reuse with capped 64MB memory limits per worker, eliminating server OOM crashes.
                    </p>
                  </div>

                  <div className={styles.pipelineStep}>
                    <span className={styles.stepNumber}>LAYER 04 // STORAGE ENGINE</span>
                    <h4 className={styles.stepTitle}>Dual-Composite Index</h4>
                    <p className={styles.stepDescription}>
                      Indexed lookup on (register_number, dob_hash) preventing full-table scans. Execution drops from 320ms to 18ms.
                    </p>
                  </div>
                </div>
              </div>

              {/* Code & Optimization Receipt */}
              <div>
                <div className={styles.sectionTitle}>
                  <Database size={14} style={{ color: '#5eead4' }} />
                  <span>Database Execution Plan &amp; Bottleneck Elimination</span>
                </div>
                <div className={styles.codePanel}>
                  <div className={styles.codeHeader}>
                    <span>mysql-slow-query-elimination.sql</span>
                    <span>ENGINE: InnoDB // BUFFER_POOL: 75% MEMORY</span>
                  </div>
                  <pre style={{ margin: 0 }}>
                    <code>
                      <span className={styles.codeComment}>-- Before: Full table scan under 3K concurrent requests caused row-level locks</span>{'\n'}
                      <span className={styles.codeKeyword}>EXPLAIN SELECT</span> id, student_name, gpa, subjects_json {'\n'}
                      <span className={styles.codeKeyword}>FROM</span> semester_results {'\n'}
                      <span className={styles.codeKeyword}>WHERE</span> register_no = <span className={styles.codeHighlight}>&apos;710423104001&apos;</span> AND dob = <span className={styles.codeHighlight}>&apos;2004-03-23&apos;</span>;{'\n'}
                      <span className={styles.codeComment}>-- [rows examined: 18,400+ | latency: 310ms | CPU: 96%]</span>{'\n\n'}
                      <span className={styles.codeComment}>-- Fix: Composite B-Tree index on (register_no, dob_hash)</span>{'\n'}
                      <span className={styles.codeKeyword}>ALTER TABLE</span> semester_results {'\n'}
                      <span className={styles.codeKeyword}>ADD INDEX</span> idx_student_verification (register_no(12), dob_hash(16));{'\n'}
                      <span className={styles.codeComment}>-- [rows examined: 1 | latency: 18ms | CPU: 14% | Zero Table Lock]</span>
                    </code>
                  </pre>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className={styles.footer}>
              <span>PROVEN UNDER PRODUCTION LOAD // AVS ENGINEERING COLLEGE</span>
              <div className={styles.footerActions}>
                <button
                  type="button"
                  onClick={handleClose}
                  className={styles.closeButton}
                >
                  Done Inspecting
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
