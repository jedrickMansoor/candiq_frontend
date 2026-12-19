'use client';

import { loginWithGoogle } from '@/services/google-auth.service';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function GoogleLoginButton() {
  return (
    <Button
      type="button"
      variant="outline"
      className="h-12 w-full px-4 py-3"
      onClick={loginWithGoogle}
    >
      <Image src="/images/icons/g.png" alt="" aria-hidden="true" width={18} height={18} />
      Continue with Google
    </Button>
  );
}
