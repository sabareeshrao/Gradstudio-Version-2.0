import json
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

def run_command(args):
    return subprocess.run(args, check=True, capture_output=True, text=True, timeout=30).stdout

def valid_media(data):
    streams = data.get('streams', [])
    if len(streams) != 1:
        return False
    audio = streams[0]
    duration = float(data.get('format', {}).get('duration', 0))
    return (audio.get('codec_name') == 'pcm_s16le'
            and audio.get('sample_rate') == '16000'
            and audio.get('channels') == 1
            and 0.95 <= duration <= 1.05)

def main(run=run_command):
    try:
        node = json.loads(run(['node', '-e', 'console.log(JSON.stringify({node:process.versions.node}))']))
        if not isinstance(node.get('node'), str) or not node['node']:
            raise ValueError('missing Node version')
        with TemporaryDirectory(prefix='day0-media-') as folder:
            source = str(Path(folder) / 'source.wav')
            output = str(Path(folder) / 'normalized.wav')
            run(['ffmpeg', '-nostdin', '-v', 'error', '-f', 'lavfi',
                 '-i', 'sine=frequency=440:duration=1:sample_rate=48000',
                 '-ac', '2', '-c:a', 'pcm_s16le', source])
            run(['ffmpeg', '-nostdin', '-v', 'error', '-i', source,
                 '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', output])
            media = json.loads(run(['ffprobe', '-v', 'error', '-select_streams', 'a:0',
                '-show_entries', 'stream=codec_name,sample_rate,channels:format=duration',
                '-of', 'json', output]))
            if not valid_media(media):
                raise ValueError('unexpected normalized media')
        print(json.dumps({'status': 'ok', 'node': node['node'], 'codec': 'pcm_s16le',
                          'sample_rate': 16000, 'channels': 1, 'duration_seconds': duration_value(media)}))
        return 0
    except (OSError, subprocess.SubprocessError, ValueError, TypeError, AttributeError):
        print(json.dumps({'status': 'failed'}))
        return 1

def duration_value(media):
    return float(media['format']['duration'])

if __name__ == '__main__':
    raise SystemExit(main())
