/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DailyEdgeFlipper from './components/DailyEdgeFlipper';
import TacticsVault from './components/TacticsVault';
import DefenseQuiz from './components/DefenseQuiz';
import MediaBreakdowns from './components/MediaBreakdowns';
import SubmitScenario from './components/SubmitScenario';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F3F4F6]">
      <Navbar />
      <main>
        <HeroSection />
        <DailyEdgeFlipper />
        <TacticsVault />
        <DefenseQuiz />
        <MediaBreakdowns />
        <SubmitScenario />
      </main>
      <Footer />
    </div>
  );
}
