import shutil
import subprocess
import sys
from pathlib import Path

PACKAGES_DIR = Path(__file__).resolve().parents[3]
FONT = str(PACKAGES_DIR / 'core/src/fonts/DMSans-Variable.ttf')


def imagemagick(tool):
    # ImageMagick 6 (e.g. Ubuntu 24.04) has no magick command
    return ['magick', tool] if shutil.which('magick') else [tool]


MONTAGE = [*imagemagick('montage'), '-font', FONT, '-background', 'white']


def list_stories(shots_dir):
    return sorted({path.name.split('__')[0] for path in Path(shots_dir).glob('*__*.png')})


def title_of(story):
    return story.replace('_', ' ').replace('~', ' · ')


def output_name(story):
    return story.replace('_', '-').replace('~', '__') + '.png'


def combine_states(shots_dir, story, output_path):
    has_disabled_state = Path(shots_dir, f'{story}__light-disabled.png').exists()
    states = ['enabled', 'disabled'] if has_disabled_state else ['enabled']
    tiles = []
    for theme in ['light', 'dark']:
        for state in states:
            label = f'{theme.capitalize()} • {state if has_disabled_state else "no disabled state"}'
            tiles += ['-label', label, str(Path(shots_dir, f'{story}__{theme}-{state}.png'))]
    subprocess.run(
        [*MONTAGE, '-pointsize', '14', '-geometry', '+8+8', '-tile', f'{len(states)}x2',
         *tiles, '-title', title_of(story), str(output_path)],
        check=True,
    )


if __name__ == '__main__':
    shots_dir, output_dir = map(Path, sys.argv[1:3])
    output_dir.mkdir(parents=True, exist_ok=True)
    for story in list_stories(shots_dir):
        combine_states(shots_dir, story, output_dir / output_name(story))
        print(title_of(story))
