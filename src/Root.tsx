import { Composition } from 'remotion';
import { TransDepokShort } from './TransDepokShort';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TransDepokShort"
      component={TransDepokShort}
      durationInFrames={2414}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
