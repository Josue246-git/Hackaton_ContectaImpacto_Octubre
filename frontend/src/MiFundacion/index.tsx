'use client';
import React from 'react';
import TitleMiFundacion from './components/TitleMiFundacion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Facebook, Globe, Instagram } from 'lucide-react';

const MiFundacion = () => {
  const foundationData = {
    id: 'w3e4r5t6',
    name: 'Fundación Ejemplo',
    shortName: 'FE',
    description: 'Una fundación dedicada a ayudar a la comunidad. Nuestra misión es mejorar la calidad de vida de las personas a través de diversos programas y actividades. Únete a nosotros para hacer una diferencia positiva.',
    website: 'https://fundacionejemplo.org',
    facebook: 'https://facebook.com/fundacionejemplo',
    instagram: 'https://instagram.com/fundacionejemplo',
  }
  
  return (
    <section>
      <TitleMiFundacion />
      <article className='w-full h-screen flex items-center justify-center p-20'>
        <Card className='flex justify-center items-center gap-2 p-6 shadow-lg w-full max-w-4xl mb-50'>
          <figure className='w-[20%] min-w-[100px]'>
            <Image
              src='/fundationExample.png'
              alt='Logo Fundación'
              width={300}
              height={300}
              className='rounded-full border-4 border-secondary shadow-lg'
            />
          </figure>

          <div className='w-[80%]'>
            <CardHeader>
              <CardTitle className='text-3xl font-bold'>
                {foundationData.name}
              </CardTitle>
              <CardDescription className='text-primary-500 font-bold text-lg '>
                "{foundationData.shortName}"
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className='text-gray-500'>
                {foundationData.description}
              </p>
            </CardContent>
            <CardFooter className='text-gray-500 flex gap-4'>
              <a
                href={foundationData.website}
                target='_blank'
              >
                <Globe />
              </a>
              <a
                href={foundationData.facebook}
                target='_blank'
              >
                <Facebook />
              </a>
              <a
                href={foundationData.instagram}
                target='_blank'
              >
                <Instagram />
              </a>
            </CardFooter>
          </div>
        </Card>
      </article>
    </section>
  );
};

export default MiFundacion;