import React, { lazy, Suspense } from 'react';
import { LucideProps } from 'lucide-react';
import dynamicIconImports from 'lucide-react/dynamicIconImports';

const fallback = <div style={{ background: '#ddd', width: 24, height: 24 }}/>

// One lazy component per icon name, so re-renders (e.g. the projects filter) don't reload icons.
const cache = new Map<string, React.LazyExoticComponent<React.ComponentType<LucideProps>>>();

interface IconProps extends Omit<LucideProps, 'ref'> {
  name: keyof typeof dynamicIconImports;
}

const Icon = ({ name, ...props }: IconProps) => {
  let LucideIcon = cache.get(name);
  if (!LucideIcon) {
    LucideIcon = lazy(dynamicIconImports[name]);
    cache.set(name, LucideIcon);
  }

  return (
    <Suspense fallback={fallback}>
      <LucideIcon {...props} />
    </Suspense>
  );
}

export default Icon
