'use client';

import { useState } from 'react';
import { SignInButton, SignUpButton, UserButton, useAuth } from '@clerk/nextjs';
import { MapPin } from 'lucide-react';
import { ShippingAddressModal } from './ShippingAddressModal';

export function AuthButtons() {
  const [openAddresses, setOpenAddresses] = useState(false);
  const { isSignedIn } = useAuth();

  if (!isSignedIn) {
    return (
      <div className="flex items-center gap-1.5">
        <SignInButton mode="modal">
          <button
            type="button"
            className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A059] hover:text-[#B38F4D] px-2 py-1"
          >
            Masuk
          </button>
        </SignInButton>
        <SignUpButton mode="modal">
          <button
            type="button"
            className="hidden sm:inline text-[11px] font-semibold uppercase tracking-wider bg-[#C5A059] text-black px-3 py-1.5 rounded-full"
          >
            Daftar
          </button>
        </SignUpButton>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpenAddresses(true)}
          className="inline-flex items-center gap-1 text-[11px] text-[#C5A059] hover:text-[#B38F4D]"
          title="Lokasi pengiriman"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Alamat</span>
        </button>
        <UserButton
          appearance={{
            elements: {
              avatarBox: 'w-7 h-7 sm:w-8 sm:h-8',
            },
          }}
        />
      </div>
      <ShippingAddressModal open={openAddresses} onClose={() => setOpenAddresses(false)} />
    </>
  );
}
