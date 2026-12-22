import { TransDepokRuteKoridor2 } from './TransDepokRuteKoridor2';
import { DepokMapPreview } from './DepokMapPreview';
import { TransDepokShortResmi } from './TransDepokShortResmi';
import { TransDepokKoridor2Rute } from './TransDepokKoridor2Rute';
import { VoxExplainerDemo } from './VoxExplainerDemo';
import { Composition } from 'remotion';
import { TransDepokShort } from './TransDepokShort';
import { SsaEnggramPreview } from './SsaEnggramPreview';
import { DepokStreetPreview } from './DepokStreetPreview';
import { DioramaGitaHubiPreview } from './DioramaGitaHubiPreview';
import { TransDepokDioramaEksperimen } from './TransDepokDioramaEksperimen';
import { BusTransDepokPly2d } from './BusTransDepokPly2d';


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
      <Composition
        id="TransDepokRuteKoridor2"
        component={TransDepokRuteKoridor2}
        durationInFrames={660}
        fps={30}
        width={1920}
        height={1080}
       />
      <Composition
        id="DioramaGitaHubiPreview"
        component={DioramaGitaHubiPreview}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
       />
      <Composition
        id="TransDepokDioramaEksperimen"
        component={TransDepokDioramaEksperimen}
        durationInFrames={2250}
        fps={30}
        width={1920}
        height={1080}
       />
      <Composition
        id="BusTransDepokPly2d"
        component={BusTransDepokPly2d}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
       />

    </>
  );
};








