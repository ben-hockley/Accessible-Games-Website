import Button from './ui/Button.jsx';
import { LuMic, LuKeyboard, LuUsers, LuHeart, LuEar, LuHand, LuSettings, LuSearch } from 'react-icons/lu';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/HomeCard.jsx';

function Home() {
  return (
    <div className='space-y-16 pb-16'>
      <section className='text-center space-y-6 py-12'>

        <h1 className='text-5x1 sm:text-6x1 bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent'>
          Welcome to AccFindr
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
        Your accessible mobile game discovery platform designed for users with hearing and dexterity impairments.
        </p>

        <div className="flex flex-wrap gap-4 justify-center pt-4">
          <div className="relative">
            <Button buttonText="Browse" onClick={() => { window.location.href = '#'; }} className="button-dark gap-2 inline-flex items-center">
              <LuSearch className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
          <div className="relative">
            <Button buttonText="Register" onClick={() => { window.location.href = '#'; }} className="button-light gap-2 inline-flex items-center">
              <LuUsers className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
    </section>

    <section className='space-y-8'>
      <div className="text-center space-y-2">
        <h2 className="text-3xl sm:text-4xl">Built for Accessibility</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Appcessible is designed from the ground up to be fully accessible through multiple input methods and clear visual feedback.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
        <CardHeader className="pb-6">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-950">
                <LuMic className="h-6 w-6 text-purple-600 dark:text-purple-400" aria-hidden="true" />
              </div>
              <CardTitle>Voice Commands</CardTitle>
              <CardDescription>
                Navigate the entire platform using voice commands. Search for games, apply filters, and manage your account hands-free.
              </CardDescription>
        </CardHeader>
      </Card>
      </div>

      

        
    </section>
    </div>
    
  );
}

export default Home;