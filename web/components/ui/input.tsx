import * as React from 'react';

import { cn } from '@/lib/utils';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'placeholder:text-primary-foreground/50 border-2 border-primary w-full min-w-0 rounded-md bg-white px-3 py-2 text-base outline-none',
        className
      )}
      {...props}
    />
  );
}

export { Input };
