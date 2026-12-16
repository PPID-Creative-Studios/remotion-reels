import { DepokMapPreview } from './DepokMapPreview';
import { TransDepokShortResmi } from './TransDepokShortResmi';
import { TransDepokKoridor2Rute } from './TransDepokKoridor2Rute';
import { VoxExplainerDemo } from './VoxExplainerDemo';
import { Composition } from 'remotion';
import { TransDepokShort } from './TransDepokShort';
import { SsaEnggramPreview } from './SsaEnggramPreview';
import { DepokStreetPreview } from './DepokStreetPreview';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TransDepokShort"
        component={TransDepokShort}
        durationInFrames={2556}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DepokMapPreview"
        component={DepokMapPreview}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TransDepokLandscapeResmi"
        component={TransDepokShortResmi}
        durationInFrames={3572}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TransDepokKoridor2Rute"
        component={TransDepokKoridor2Rute}
        durationInFrames={653}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};








