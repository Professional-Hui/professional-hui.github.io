// import classNames from 'classnames';
// import Image from 'next/image';
import {FC, memo} from 'react';

import {ResearchData, SectionId} from '../../data/data';
import Section from '../Layout/Section';

const Research: FC = memo(() => {
  const {description, publicationItems} = ResearchData;

  return (
    <Section className="bg-neutral-800" sectionId={SectionId.Research}>
      <div className="flex flex-col gap-y-2 pb-9">
        <h2 className="text-center text-3xl font-bold text-white md:text-left">Research</h2>
        <p className="text-lg leading-relaxed text-neutral-200">{description}</p>
      </div>

      <h3 className="border-b border-neutral-500 pb-2 text-center text-2xl font-bold text-white md:text-left">
        Publications &amp; Preprints
      </h3>
      <ul className="mt-4 list-disc space-y-4 pl-5 text-neutral-200">
        {publicationItems.map(({title, colaborators, arxivid, year, preprintinfo, printinfo, volumepage, url}) => {
          const href = url || (arxivid ? `https://arxiv.org/abs/${arxivid}` : undefined);
          return (
            <li key={title}>
              <p className="text-lg leading-relaxed">
                {href ? (
                  <a
                    className="text-white underline decoration-neutral-400 underline-offset-4 hover:decoration-white"
                    href={href}>
                    {title}
                  </a>
                ) : (
                  title
                )}
                .{' '}
                {printinfo ? (
                  <>
                    <cite className="font-semibold">{printinfo}</cite> {volumepage}
                  </>
                ) : (
                  <>
                    {preprintinfo && `${preprintinfo} `}
                    {arxivid ? `arXiv: ${arxivid}.` : `${year}.`}
                  </>
                )}
              </p>
              {colaborators && (
                <p className="text-base">
                  with <span className="italic">{colaborators}</span>
                </p>
              )}
            </li>
          );
        })}
      </ul>

      {/* <div className={classNames('grid grid-cols-1 gap-y-4', {'md:grid-cols-4': !!profileImageSrc})}>
        {!!profileImageSrc && (
          <div className="col-span-1 flex justify-center md:justify-start">
            <div className="relative h-24 w-24 overflow-hidden rounded-xl md:h-32 md:w-32">
              <Image alt="about-me-image" className="h-full w-full object-cover" src={profileImageSrc} />
            </div>
          </div>
        )}
        <div className={classNames('col-span-1 flex flex-col gap-y-6', {'md:col-span-3': !!profileImageSrc})}>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aboutItems.map(({label, text, Icon}, idx) => (
              <li className="col-span-1 flex  items-start gap-x-2" key={idx}>
                {Icon && <Icon className="h-5 w-5 text-white" />}
                <span className="text-sm font-bold text-white">{label}:</span>
                <span className=" text-sm text-gray-300">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div> */}
    </Section>
  );
});

Research.displayName = 'Research';
export default Research;
