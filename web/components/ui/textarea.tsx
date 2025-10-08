import * as React from 'react';

import { cn } from '@/lib/utils';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-primary border-2 placeholder:text-primary-foreground/50 flex field-sizing-content min-h-16 w-full rounded-md bg-white px-3 py-2 text-base outline-none',
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
