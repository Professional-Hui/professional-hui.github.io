import {ChevronDownIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo} from 'react';

import {heroData, SectionId} from '../../data/data';
import Section from '../Layout/Section';

const Hero: FC = memo(() => {
  const {imageSrc, name, actions, aboutme} = heroData;

  return (
    <Section noPadding sectionId={SectionId.Hero}>
      <div className="relative flex min-h-[100svh] w-full items-center justify-center px-4 py-20">
        <Image
          alt={`${name}-image`}
          className="absolute inset-0 h-full w-full object-cover"
          placeholder="blur"
          priority
          src={imageSrc}
        />
        <div className="relative z-10 w-full max-w-4xl rounded-2xl bg-slate-900/70 px-6 py-7 shadow-xl ring-1 ring-inset ring-white/10 backdrop-blur-sm sm:p-10 lg:px-12">
          <h1 className="text-center text-2xl font-bold text-white sm:text-4xl lg:text-6xl">{name}</h1>

          <div
            className={classNames('mt-6 grid items-center gap-6 md:mt-8 md:gap-8 lg:gap-12', {
              'md:grid-cols-[12rem_minmax(0,1fr)] lg:grid-cols-[14rem_minmax(0,1fr)]': !!aboutme.profileImageSrc,
            })}>
            {aboutme.profileImageSrc && (
              <figure className="mx-auto w-full max-w-[10rem] md:max-w-none">
                <Image
                  alt="Hanfei Guo looking toward the mountains in Queenstown"
                  className="h-auto w-full rounded-lg ring-1 ring-white/20"
                  src={aboutme.profileImageSrc}
                  unoptimized
                />
                {aboutme.profileImageCaption && (
                  <figcaption className="mt-2 text-center text-xs tracking-wide text-slate-200">
                    {aboutme.profileImageCaption}
                  </figcaption>
                )}
              </figure>
            )}
            <div>
              <h2 className="text-2xl font-bold text-white md:text-3xl">About me</h2>
              <div className="mt-3 leading-relaxed text-slate-100 md:text-lg md:leading-relaxed">
                {aboutme.description}
              </div>
            </div>
          </div>

          {actions.length > 0 && (
            <div className="mt-6 flex w-full justify-center gap-x-4">
              {actions.map(({href, text, primary, Icon}) => (
                <a
                  className={classNames(
                    'flex gap-x-2 rounded-full border-2 bg-none px-4 py-2 text-sm font-medium text-white ring-offset-gray-700/80 hover:bg-gray-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 sm:text-base',
                    primary ? 'border-orange-500 ring-orange-500' : 'border-white ring-white',
                  )}
                  href={href}
                  key={text}>
                  {text}
                  {Icon && <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="absolute inset-x-0 bottom-6 flex justify-center">
          <a
            className="rounded-full bg-white p-1 ring-white ring-offset-2 ring-offset-gray-700/80 focus:outline-none focus:ring-2 sm:p-2"
            href={`/#${SectionId.Research}`}>
            <ChevronDownIcon className="h-5 w-5 bg-transparent sm:h-6 sm:w-6" />
          </a>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
