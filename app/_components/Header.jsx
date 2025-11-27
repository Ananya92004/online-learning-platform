'use client'

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useUser, SignOutButton } from '@clerk/nextjs';
import React from 'react';

function Header() {
  const router = useRouter();
  const { isSignedIn } = useUser();

  const goLogin = () => router.push('/sign-in');
  const goSignUp = () => router.push('/sign-up');
  const goDashboard = () => router.push('/workspace');

  return (
    <nav className="flex w-full items-center justify-between border-t border-b border-neutral-200 px-4 py-4 dark:border-neutral-800">
      <div className="flex items-center gap-2 mx-4 md:mx-10">
        <Image src="/logo.svg" alt="logo" width={35} height={35} />
        <h1 className="text-base font-bold md:text-2xl">Learners</h1>
      </div>

      <div className="flex items-center gap-2">
        {!isSignedIn ? (
          <>
            <button
              onClick={goLogin}
              className="w-24 md:w-32 rounded-lg bg-primary px-6 py-2 font-medium text-white transition-transform duration-300 hover:-translate-y-1 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              Login
            </button>
            <button
              onClick={goSignUp}
              className="w-24 md:w-32 transform rounded-lg border border-gray-300 bg-white px-6 py-2 font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 dark:border-gray-700 dark:bg-black dark:text-white dark:hover:bg-gray-900">
              Sign Up
            </button>
          </>
        ) : (
          <>
            <button onClick={goDashboard} className="w-24 md:w-32 transform rounded-lg bg-primary px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
            Dashboard
            </button>
            <SignOutButton>
            <button className="w-24 md:w-32 transform rounded-lg border border-gray-300 bg-white px-6 py-2 font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 dark:border-gray-700 dark:bg-black dark:text-white dark:hover:bg-gray-900">
            Sign Out
            </button>
            </SignOutButton>
          </>
        )}
      </div>
    </nav>
  );
}

export default Header;
