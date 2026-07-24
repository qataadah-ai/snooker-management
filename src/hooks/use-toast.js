import { toast as sonnerToast } from 'sonner';

export function toast({ title, description, variant = "default" }) {
  if (variant === "destructive") {
    sonnerToast.error(title, {
      description: description,
    });
  } else if (variant === "success") {
    sonnerToast.success(title, {
      description: description,
    });
  } else {
    sonnerToast(title, {
      description: description,
    });
  }
}
