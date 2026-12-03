import Image from 'next/image';
import {FC, memo} from 'react';

import {aboutData, SectionId} from '../../data/data';
import Section from '../Layout/Section';

const Introduction: FC = memo(() => {
  const {name, chineseName, profileImageSrc, profileImageCaption, description} = aboutData;

  return (
    <Section className="bg-slate-50" noPadding sectionId={SectionId.About}>
      <div className="mx-auto grid max-w-screen-lg gap-y-7 px-6 pb-16 pt-20 sm:px-10 sm:pt-28 md:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] md:gap-x-12 md:gap-y-0 md:pb-24 md:pt-36 lg:gap-x-20 lg:pt-40">
        <h1 className="whitespace-nowrap font-serif text-[min(9vw,3rem)] leading-none tracking-tight text-slate-950 md:col-start-2 md:row-start-1 md:self-end md:text-[clamp(2.75rem,5vw,4.25rem)]">
          {name}
          <span aria-hidden="true" className="mx-[0.18em] font-sans text-[0.64em] tracking-normal text-slate-400">
            |
          </span>
          <span className="font-sans text-[0.68em] font-medium tracking-normal text-slate-700" lang="zh-Hans">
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
          <figcaption className="mt-3 text-center text-xs tracking-wide text-slate-600">{profileImageCaption}</figcaption>
        </figure>

        <div className="border-t border-slate-200 pt-5 md:col-start-2 md:row-start-2 md:mt-8 md:self-start md:pt-6">
          <h2 className="mb-3 text-xl font-semibold text-slate-950">About me</h2>
          <div className="text-base leading-relaxed text-slate-700 md:text-lg md:leading-relaxed">{description}</div>
        </div>
      </div>
    </Section>
  );
});

Introduction.displayName = 'Introduction';
export default Introduction;
