const prefix = '/animation-media/';

type Attribution = {
  source: string;
  author: string;
  license: string;
  licenseUrl?: string;
  changes: string;
};
type Clip = Attribution & { kind: 'clip'; src: string; poster: string; date: string };
type Model = Attribution & { kind: 'model'; src: string };

export const animationMedia: Partial<Record<string, Clip | Model>> = {
  'cardiac-cycle': {
    kind: 'clip', src: `${prefix}cardiac-cycle.mp4`, poster: `${prefix}cardiac-cycle.webp`,
    author: 'DrJanaOfficial, with a Wiggers diagram derived from Xavax',
    source: 'https://commons.wikimedia.org/wiki/File:Cardiac-Cycle-Animated.gif',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    changes: 'Resized, slowed and repeated three times in a silent MP4. The adaptation is available under the same license.',
    date: '2016-12-23',
  },
  'sliding-filaments': {
    kind: 'clip', src: `${prefix}sliding-filaments.mp4`, poster: `${prefix}sliding-filaments.webp`,
    author: 'Hamish Darby',
    source: 'https://commons.wikimedia.org/wiki/File:Actin_Myosin.gif',
    license: 'Public domain',
    changes: 'Repeated three times in a silent MP4.',
    date: '2002-12-20',
  },
  'heart-surface': {
    kind: 'model', src: `${prefix}heart.stl`, author: 'neshallads',
    source: 'https://commons.wikimedia.org/wiki/File:3D_model_of_a_human_heart.stl',
    license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    changes: 'Unmodified STL. The viewer adds lighting and centres the model for rotation.',
  },
  'knee-flexion-during-gait': {
    kind: 'clip', src: `${prefix}knee-flexion-during-gait.mp4`, poster: `${prefix}knee-flexion-during-gait.webp`,
    author: 'Yyu9139', source: 'https://commons.wikimedia.org/wiki/File:Knee_flexion.gif',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', date: '2013-09-26',
    changes: 'Converted to silent MP4 under the original terms.',
  },
  'axial-brain-mri': {
    kind: 'clip', src: `${prefix}axial-brain-mri.mp4`, poster: `${prefix}axial-brain-mri.webp`,
    author: 'Nevit Dilmen and Tekks', source: 'https://commons.wikimedia.org/wiki/File:Brain_MRI.gif',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', date: '2012-08-19',
    changes: 'Converted to silent MP4 under the original terms.',
  },
  'meiosis': {
    kind: 'clip', src: `${prefix}meiosis.mp4`, poster: `${prefix}meiosis.webp`,
    author: 'SadiesBurrow', source: 'https://commons.wikimedia.org/wiki/File:MeiosisAnimation.gif',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', date: '2023-02-14',
    changes: 'Converted to silent MP4 under the original terms.',
  },
  'early-fetal-movement': {
    kind: 'clip', src: `${prefix}early-fetal-movement.mp4`, poster: `${prefix}early-fetal-movement.webp`,
    author: 'Mikael Häggström', source: 'https://commons.wikimedia.org/wiki/File:Movements_at_gestational_age_of_9_weeks.gif',
    license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', date: '2014-04-08',
    changes: 'Converted to silent MP4 under the original terms.',
  },
};
