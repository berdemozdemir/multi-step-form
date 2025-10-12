'use client';

import { Button } from '@/components/ui/button';
import { paths } from '@/lib/paths';
import { useFormStore } from '@/lib/store';
import { Calendar1, IdCard, Lock, Mail, UserIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const ResultPage = () => {
  const router = useRouter();

  const {
    firstName,
    lastName,
    email,
    userName,
    birthDate,
    password,
    clearState,
  } = useFormStore();

  useEffect(() => {
    if (!useFormStore.persist.hasHydrated) return;

    if (!firstName || !lastName || !email || !userName || !password)
      router.push(paths.name);
  }, [firstName, lastName, email, userName, password, router]);

  return (
    <div className='w-full max-w-xs space-y-2 rounded-md bg-white p-6 shadow-lg'>
      <h2 className='text-2xl font-semibold'>Result Page</h2>

      <p className='flex items-center gap-1'>
        <IdCard />

        <span>
          {firstName} {lastName}
        </span>
      </p>

      <p className='flex items-center gap-1'>
        <Mail />

        <span>{email}</span>
      </p>

      <p className='flex items-center gap-1'>
        <UserIcon />

        <span>{userName}</span>
      </p>

      <p className='flex items-center gap-1'>
        <Calendar1 />

        <span>{birthDate}</span>
      </p>

      <p className='flex items-center gap-1'>
        <Lock />

        <span>{password}</span>
      </p>

      <p className='mb-4 text-xs text-gray-400 italic'>
        Since this application is a mock application, the data is not sent
        anywhere and is only stored in the Zustand store.
      </p>

      <Button
        variant='outline'
        className='w-full'
        onClick={() => {
          clearState();

          router.push(paths.name);
        }}
      >
        Go and fill the form again
      </Button>
    </div>
  );
};

export default ResultPage;
