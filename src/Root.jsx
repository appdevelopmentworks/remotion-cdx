import React from 'react';
import {Composition, Folder} from 'remotion';
import {AntarcticTreatyVideo} from './videos/AntarcticTreatyVideo';
import {RescueCatMicrochipVideo} from './videos/RescueCatMicrochipVideo';

const u = (value) => JSON.parse(`"${value}"`);

export const RemotionRoot = () => {
  return (
    <Folder name="Explainer">
      <Composition
        id="AntarcticTreatyExplainer"
        component={AntarcticTreatyVideo}
        durationInFrames={1560}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: u('\\u5357\\u6975\\u6761\\u7d04'),
          subtitle: u(
            '\\u5e73\\u548c\\u3068\\u79d1\\u5b66\\u3067\\u5b88\\u308b\\u3001\\u5357\\u6975\\u306e\\u305f\\u3081\\u306e\\u56fd\\u969b\\u30eb\\u30fc\\u30eb',
          ),
        }}
      />
      <Composition
        id="RescueCatMicrochipExplainer"
        component={RescueCatMicrochipVideo}
        durationInFrames={1680}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: u('\\u4fdd\\u8b77\\u732b\\u3068\\u0049\\u0043\\u30c1\\u30c3\\u30d7'),
          subtitle: u(
            '\\u8ff7\\u5b50\\u5bfe\\u7b56\\u3068\\u5bb6\\u65cf\\u306b\\u3064\\u306a\\u3050\\u3001\\u5c0f\\u3055\\u304f\\u3066\\u983c\\u308c\\u308b\\u76ee\\u5370\\u3002',
          ),
        }}
      />
    </Folder>
  );
};
