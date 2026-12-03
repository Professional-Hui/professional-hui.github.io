import localFont from 'next/font/local';
import Image from 'next/image';
import {FC, memo} from 'react';

import {aboutData, SectionId} from '../../data/data';
import aboutBackground from '../../images/IMG_3477.webp';
import Section from '../Layout/Section';

const latinNameFont = localFont({
  src: '../../fonts/source-serif-4-name.woff2',
  weight: '700',
  adjustFontFallback: false,
  fallback: ['Georgia', 'serif'],
});

const chineseNameFont = localFont({
  src: '../../fonts/noto-serif-sc-name.woff2',
  weight: '700',
  adjustFontFallback: false,
  fallback: ['"Songti SC"', 'SimSun', 'serif'],
});

const Introduction: FC = memo(() => {
  const {name, chineseName, profileImageSrc, profileImageCaption, description} = aboutData;

  return (
    <Section className="relative isolate bg-neutral-950 text-white" noPadding sectionId={SectionId.About}>
      <Image alt="" className="-z-10 object-cover" fill priority src={aboutBackground} unoptimized />

      <div className="mx-auto grid max-w-screen-lg gap-y-7 px-6 pb-16 pt-20 sm:px-10 sm:pt-28 md:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] md:gap-x-12 md:gap-y-0 md:pb-24 md:pt-36 lg:gap-x-20 lg:pt-40">
        <h1
          className={`${latinNameFont.className} whitespace-nowrap text-center text-[min(8.25vw,2.75rem)] font-bold leading-none md:col-start-2 md:row-start-1 md:self-end md:text-left md:text-[clamp(2.5rem,4.4vw,3.5rem)]`}>
          <span lang="en">{name}</span>
          <span aria-hidden="true" className="mx-[0.12em]">
            |
          </span>
          <span className={chineseNameFont.className} lang="zh-Hans">
            {chineseName}
          </span>
        </h1>

        <figure className="mx-auto w-full max-w-[13rem] md:col-start-1 md:row-span-2 md:row-start-1 md:max-w-none">
          <Image
            alt="Hanfei Guo looking toward the mountains in Queenstown"
            className="h-auto w-full rounded-md"
            priority
            src={profileImageSrc}
            unoptimized
          />
          <figcaption className="mt-3 text-center text-xs tracking-wide">{profileImageCaption}</figcaption>
        </figure>

        <div className="border-t border-white/25 pt-5 md:col-start-2 md:row-start-2 md:mt-8 md:self-start md:pt-6">
          <h2 className="mb-3 text-xl font-semibold">About me</h2>
          <div className="text-base leading-relaxed md:text-lg md:leading-relaxed">{description}</div>
        </div>
      </div>
    </Section>
  );
});

Introduction.displayName = 'Introduction';
export default Introduction;
