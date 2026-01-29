import * as heetPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

const heet = heetPrimitive.Root;

const heetTrigger = heetPrimitive.Trigger;

const heetClose = heetPrimitive.Close;

const heetPortal = heetPrimitive.Portal;

const heetOverlay = React.forwardRef<
  React.ElementRef<typeof heetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof heetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <heetPrimitive.Overlay
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
    ref={ref}
  />
));
heetOverlay.displayName = heetPrimitive.Overlay.displayName;

const heetVariants = cva(
  "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom:
          "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right:
          "inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  },
);

interface heetContentProps
  extends
    React.ComponentPropsWithoutRef<typeof heetPrimitive.Content>,
    VariantProps<typeof heetVariants> {}

const heetContent = React.forwardRef<
  React.ElementRef<typeof heetPrimitive.Content>,
  heetContentProps
>(({ side = "right", className, children, ...props }, ref) => (
  <heetPortal>
    <heetOverlay />
    <heetPrimitive.Content
      ref={ref}
      className={cn(heetVariants({ side }), className)}
      {...props}
    >
      {children}
      <heetPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-secondary hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </heetPrimitive.Close>
    </heetPrimitive.Content>
  </heetPortal>
));
heetContent.displayName = heetPrimitive.Content.displayName;

const heetHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-2 text-center sm:text-left",
      className,
    )}
    {...props}
  />
);
heetHeader.displayName = "heetHeader";

const heetFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className,
    )}
    {...props}
  />
);
heetFooter.displayName = "heetFooter";

const heetTitle = React.forwardRef<
  React.ElementRef<typeof heetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof heetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <heetPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold text-foreground", className)}
    {...props}
  />
));
heetTitle.displayName = heetPrimitive.Title.displayName;

const heetDescription = React.forwardRef<
  React.ElementRef<typeof heetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof heetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <heetPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
heetDescription.displayName = heetPrimitive.Description.displayName;

export {
  heet,
  heetClose,
  heetContent,
  heetDescription,
  heetFooter,
  heetHeader,
  heetOverlay,
  heetPortal,
  heetTitle,
  heetTrigger,
};
