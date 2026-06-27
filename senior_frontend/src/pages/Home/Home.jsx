import React from 'react';
import BooksSection from '../../components/HomeComponents/BooksSection/BooksSection';
import GirlsBooksSection from '../../components/HomeComponents/genderSection/GirlsBooksSection/GirlsBooksSection';
import BoysBooksSection from '../../components/HomeComponents/genderSection/BoysBooksSection/BoysBooksSection';
import GenerateStoryAISection from '../../components/HomeComponents/GenerateStoryAI/GenerateStoryAI';
import PersonalizeHeroSection from '../../components/HomeComponents/PersonalizeHeroSection/PersonalizeHeroSection';
import InteractiveStoriesSection from '../../components/HomeComponents/InteractiveStoriesSection/InteractiveStoriesSection';
import PersonalizedStorySection from "../../components/HomeComponents/PersonalizedStorySection2/PersonalizedStorySection2";


const Home = () => {
  return (
    <div className="home-page">
     < PersonalizeHeroSection/>
      <BooksSection />
      <GenerateStoryAISection />
        <BoysBooksSection />
      <InteractiveStoriesSection/>
       <GirlsBooksSection />
    </div>
  );
};

export default Home;
