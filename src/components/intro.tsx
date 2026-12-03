'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

import { Button } from '@/components/button';
import { Icons } from '@/components/icons';
import { useSectionInView } from '@/hooks/use-section-in-view';
import Image from 'next/image';

export const Intro = () => {
  const { ref } = useSectionInView('Home');

  return (
    <section
      ref={ref}
      id="home"
      className="flex min-h-[calc(100svh-5.25rem)] scroll-mt-96 flex-col items-center justify-center gap-4 text-center sm:min-h-[calc(100svh-7.75rem)]"
    >
      <motion.a
        initial={{ opacity: 1, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          type: 'tween',
          duration: 0.2,
        }}
        href="https://github.com/Weedanta"
        className="bg-muted mb-4 aspect-square w-64 overflow-hidden rounded-full md:w-72"
      >
        <Image
          src="/img/profile.webp"
          width={288}
          height={288}
          priority
          sizes="(max-width: 767px) 256px, 288px"
          className="size-full object-contain"
          alt="Bagus Wedanta"
        />
      </motion.a>
      <motion.h1
        initial={{ opacity: 1, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold leading-tight tracking-tighter sm:text-4xl"
      >
        Hello, I&apos;m Bagus Wedanta.
      </motion.h1>
      <motion.p
        initial={{ opacity: 1, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.1,
        }}
        className="text-muted-foreground max-w-lg"
      >
        I&apos;m an Information Technology student from Indonesia on the
        fast-track program, so I&apos;m doing my bachelor&apos;s and
        master&apos;s back to back. I build full-stack web and mobile apps, and
        lately I&apos;ve gotten more into system analysis and design: working
        out what a system actually needs before I write the code for it. Also, I
        use CachyOS, BTW.
      </motion.p>
      <motion.div
        initial={{ opacity: 1, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.1,
        }}
        className="flex flex-row gap-2"
      >
        <Button asChild size="lg">
          <Link href="#contact">
            Get in touch <Icons.arrowRight className="ml-2 size-4" />
          </Link>
        </Button>
        <Button
          variant="secondary"
          size="lg"
          className="hidden sm:flex"
          asChild
        >
          <a href="/baguswedanta.pdf" download>
            Download CV <Icons.download className="ml-2 size-4" />
          </a>
        </Button>
        <Button variant="secondary" size="icon" asChild>
          <a
            href="https://www.linkedin.com/in/baguswedanta/"
            aria-label="LinkedIn"
          >
            <Icons.linkedin className="size-6" />
          </a>
        </Button>
        <Button variant="secondary" size="icon" asChild>
          <a href="https://github.com/Weedanta" aria-label="Github">
            <Icons.github className="size-6" />
          </a>
        </Button>
      </motion.div>
    </section>
  );
};
