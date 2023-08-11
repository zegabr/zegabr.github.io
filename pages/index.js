import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import under_construction_gif from '../gifs/under_construction_1.gif'

function Home() {
  return (
    <div>
      <h1>Under Construction</h1>
      <Image src={under_construction_gif} alt="Loading..." />

      <h3>
        Meanwhile, here is my{' '}
        <Link href="/cv.pdf">
          CV
        </Link>
      </h3>

    </div>
  );
}

export default Home;
