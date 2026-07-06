import { motion } from 'framer-motion';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  style?: React.CSSProperties;
}

export function Skeleton({ width = '100%', height = 16, borderRadius = 8, style }: SkeletonProps) {
  return (
    <motion.div
      className="skeleton"
      style={{ width, height, borderRadius, ...style }}
      animate={{ opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

export function StatCardSkeleton() {
  return (
    <div className="stat-card" style={{ padding: 20, gap: 12 }}>
      <div className="stat-header">
        <Skeleton width={40} height={40} borderRadius={12} />
        <Skeleton width={15} height={15} borderRadius="50%" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Skeleton width={60} height={30} />
        <Skeleton width={100} height={16} />
      </div>
      <Skeleton width={130} height={14} />
    </div>
  );
}

export function TripCardSkeleton() {
  return (
    <div className="trip-card">
      <div className="trip-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Skeleton width={32} height={32} borderRadius={12} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Skeleton width={60} height={14} />
            <Skeleton width={80} height={12} />
          </div>
        </div>
        <Skeleton width={80} height={22} borderRadius={999} />
      </div>
      <Skeleton width={140} height={16} />
      <Skeleton width="100%" height={8} borderRadius={999} />
      <Skeleton width={120} height={14} />
    </div>
  );
}
