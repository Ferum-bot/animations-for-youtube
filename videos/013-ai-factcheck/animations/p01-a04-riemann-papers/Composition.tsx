import React from 'react';
import {AbsoluteFill} from 'remotion';
import {easing, PresenterPreview, progress, SceneStage, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Source} from '../../shared/Source';
import {Reactions} from './Reactions';
import {Captions} from './Captions';

const preview = {
  photoSrc: 'generated/013-ai-factcheck/presenter.png',
  audioSrc: 'generated/013-ai-factcheck/riemann-papers.wav',
};

const Composition: React.FC<PreviewProps> = (props) => {
  const {timeMs, endMs} = useSceneTime();
  const fade = (start: number, end: number) => progress(timeMs, start, end, easing.transform);

  return <AbsoluteFill>
    <PresenterPreview {...props} media={preview} />
    <SceneStage label="Статьи о нулях дзета-функции, реакции и записка Левента Альпёге">
      {timeMs < 20400 && <g opacity={fade(0, 400) * (1 - fade(19800, 20400))}>
        {timeMs < 4110 && <Source name="arxiv" timeMs={timeMs} view={[0, 0, 1050]}
          move={{from: 580, to: 1690, destination: [0, 52, 790]}}
          highlights={[[350, 920, 102, 86, 77, 15]]}
          underlines={[[1420, 2060, 20, 198, 110, 2.4], [2730, 3380, 140, 198, 107, 2.4]]} />}
        {timeMs >= 3550 && timeMs < 14800 && <g opacity={fade(3790, 4110)}>
          <Source name="august" timeMs={timeMs} view={[57, 57, 498]}
            move={{from: 5520, to: 7160, destination: [101, 172, 410]}}
            highlights={[[7530, 8180, 370, 265, 26.5, 10], [11760, 12780, 338, 243, 137, 10]]}
            underlines={[[10340, 11240, 403, 241.5, 63, 1.1]]} />
        </g>}
        {timeMs >= 14000 && timeMs < 16820 && <g opacity={fade(14450, 14800)}>
          <Source name="pratt" timeMs={timeMs} view={[63, 56, 486]}
            underlines={[[15000, 15620, 235, 117, 98, 1.2]]} />
        </g>}
        {timeMs >= 16200 && <g opacity={fade(16540, 16820)}>
          <Source name="theorem" timeMs={timeMs} view={[41, 287, 530]}
            move={{from: 16670, to: 17470, destination: [50, 305, 512]}}
            highlights={[[17000, 17550, 145, 409, 103, 12]]}
            underlines={[[17750, 18350, 493, 421, 47, 1.2], [18350, 18770, 72, 433, 53, 1.2]]} />
        </g>}
        <Captions timeMs={timeMs} />
      </g>}

      {timeMs >= 19800 && timeMs < 23900 && <Reactions timeMs={timeMs} />}

      {timeMs >= 23200 && <g opacity={fade(23500, 23900) * (1 - fade(endMs - 500, endMs))}>
        {timeMs < 27000 && <Source name="tao" timeMs={timeMs} view={[2, 115, 1036]}
          move={{from: 23880, to: 24730, destination: [359, 277, 546]}}
          highlights={[[24510, 25050, 378, 417, 100, 16]]}
          underlines={[[25850, 26400, 797, 433, 71, 2]]} />}
        {timeMs >= 26400 && timeMs < 36700 && <g opacity={fade(26660, 27000)}>
          <Source name="remark" timeMs={timeMs} view={[99, 5, 414]}
            move={{from: 27200, to: 28400, destination: [116, 33, 380]}}
            highlights={[[27780, 28350, 320, 96.5, 86, 12, 33000], [28350, 28740, 409, 96.5, 69, 12, 33000],
              [28740, 29050, 133, 109, 56, 11, 33000], [29950, 30450, 148, 96.5, 38, 12, 33000],
              [33850, 34750, 175, 120.5, 152, 12]]}
            underlines={[[31250, 32010, 221, 108.4, 97, 1.3, 33000]]} />
        </g>}
        {timeMs >= 36000 && <g opacity={fade(36350, 36700)}>
          <Source name="scope" timeMs={timeMs} view={[75, 109, 950]}
            move={{from: 36500, to: 37300, destination: [99, 164, 902]}}
            highlights={[[37050, 37800, 343, 339, 160, 23]]} />
        </g>}
        <Captions timeMs={timeMs} />
      </g>}
    </SceneStage>
  </AbsoluteFill>;
};

export default Composition;
