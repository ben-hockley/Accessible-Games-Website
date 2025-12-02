import Button from './ui/Button.jsx';
import { useNavigate } from 'react-router-dom';
import { LuMic, LuKeyboard, LuUsers, LuHeart, LuEar, LuHand, LuSettings, LuSearch } from 'react-icons/lu';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/HomeCard.jsx';
import { useEffect } from 'react';

function Home() {
  const navigate = useNavigate();
  useEffect(() => {
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, []);

  return (
    <div className='space-y-16 pt-20 pb-16 mx-10'>
      <section className='text-center space-y-6 py-12'>

        <h1 className='text-5x1 sm:text-6x1 bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent'>
          Welcome to AccessiPlay
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
        Your accessible mobile game discovery platform designed for users with hearing and dexterity impairments.
        </p>

        <div className="flex flex-wrap gap-4 justify-center pt-4">
          <div className="relative">
            <Button buttonText="Browse" onClick={() => { navigate('/browse'); }} className="gap-2 inline-flex items-center bg-white text-black">
              <LuSearch className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
          <div className="relative">
            <Button buttonText="Register" onClick={() => { navigate('/register'); }} className="gap-2 inline-flex items-center bg-white text-black">
              <LuUsers className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
    </section>

    <section className='space-y-8'>
      <div className="text-center space-y-2 mb-15">
        <h2 className="text-3xl sm:text-4xl">Built for Accessibility</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          AccessiPlay is designed from the ground up to be fully accessible through multiple input methods and clear visual feedback.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 px-8">
        <Card>
        <CardHeader className="pb-6 text-left">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-950">
                <LuMic className="h-6 w-6 text-purple-600 dark:text-purple-400" aria-hidden="true" />
              </div>
              <CardTitle className="">Voice Commands</CardTitle>
              <CardDescription>
                Navigate the entire platform using voice commands. Search for games, apply filters, and manage your account hands-free. 
                Say "Wake up" and then "help me" to get started.
                <br></br>
                Please note that voice command functionality is optimised for Google Chrome and Firefox browsers. Other browsers may not fully support all features.
              </CardDescription>
          </CardHeader>
        </Card>

        <Card>
            <CardHeader className="pb-6 text-left">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-950">
                <LuKeyboard className="h-6 w-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              </div>
              <CardTitle className="">Keyboard Navigation</CardTitle>
              <CardDescription>
                Full keyboard support with clear focus indicators. Navigate through games, filters, and forms using only your keyboard.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-6 text-left">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-950">
                <LuEar className="h-6 w-6 text-green-600 dark:text-green-400" aria-hidden="true" />
              </div>
              <CardTitle>Visual Alternatives</CardTitle>
              <CardDescription>
                All audio content has visual equivalents. Every sound, notification, and audio cue is accompanied by clear visual feedback.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-6 text-left">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-950">
                <LuHand className="h-6 w-6 text-orange-600 dark:text-orange-400" aria-hidden="true" />
              </div>
              <CardTitle>Dexterity-Friendly</CardTitle>
              <CardDescription>
                Large click targets, generous spacing, and forgiving interaction areas make the platform easy to use with limited hand mobility.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-6 text-left">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-pink-100 dark:bg-pink-950">
                <LuSettings className="h-6 w-6 text-pink-600 dark:text-pink-400" aria-hidden="true" />
              </div>
              <CardTitle>Personalized Preferences</CardTitle>
              <CardDescription>
                Set your accessibility preferences once, and we'll automatically filter games to match your needs every time you browse.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-6 text-left">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100 dark:bg-red-950">
                <LuHeart className="h-6 w-6 text-red-600 dark:text-red-400" aria-hidden="true" />
              </div>
              <CardTitle>Community Reviews</CardTitle>
              <CardDescription>
                Read reviews from other users with similar accessibility needs and share your own experiences with the community.
              </CardDescription>
            </CardHeader>
          </Card>
      </div>
      
    </section>

    <section className="space-y-8">
        <div className="text-center space-y-2 mb-15">
          <h2 className="text-3xl sm:text-4xl">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Getting started with AccessiPlay is easy. Follow these simple steps to find your next favorite accessible game.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 px-8">
          <Card className="border-2">
            <CardHeader className="pb-6 text-left">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-white">
                <span className="font-bold">1</span>
              </div>
              <CardTitle>Create an Account</CardTitle>
              <CardDescription>
                Sign up for a free account to unlock features like favorites, wishlists, reviews, and personalized accessibility preferences.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2">
            <CardHeader className="pb-6 text-left">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-white">
                <span className="font-bold">2</span>
              </div>
              <CardTitle>Set Your Preferences</CardTitle>
              <CardDescription>
                Tell us about your accessibility needs. We'll automatically show you games that match your requirements every time you browse.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2">
            <CardHeader className="pb-6 text-left">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-white">
                <span className="font-bold">3</span>
              </div>
              <CardTitle>Discover Games</CardTitle>
              <CardDescription>
                Browse our curated collection of accessible games. Filter by genre, play mode, and accessibility features to find the perfect game.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
    </section>

    <section className="rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-700 dark:to-blue-700 p-12 text-center text-white space-y-4">
        <h2 className="text-3xl sm:text-4xl">Ready to Get Started?</h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto">
          Join our community of gamers and discover mobile games that are designed to be accessible for everyone.
        </p>
        <div className="flex flex-wrap gap-4 justify-center pt-4">
            <div className="relative">
            <Button buttonText="Browse" onClick={() => { navigate('/browse'); }} className="gap-2 inline-flex items-center bg-black">
              <LuSearch className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
          <div className="relative">
            <Button buttonText="Register" onClick={() => { navigate('/register'); }} className="gap-2 inline-flex items-center bg-black">
              <LuUsers className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    
    </div>
    
  );
}

export default Home;