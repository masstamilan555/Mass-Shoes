import React from 'react';

const Shoecard = ({ imgurl, changebigshoe, bigshoe }) => {
  const handleClick = () => {
    if (bigshoe !== imgurl.bigShoe) {
      changebigshoe(imgurl.bigShoe);
    }
  };

  return (
    <div className={`border-2 rounded-xl ${bigshoe === imgurl.bigShoe ? 'border-coral-red' : 'border-transparent'} cursor-pointer max-sm:flex-1`} onClick={handleClick}>
      <div className='flex justify-center items-center bg-card bg-center bg-cover sm:w-40 sm:h-40 rounded-xl max-sm:p-4'>
        <img src={imgurl.thumbnail} className="object-contain" alt="shoe collection" />
      </div>
    </div>
  );
};

export default Shoecard;
