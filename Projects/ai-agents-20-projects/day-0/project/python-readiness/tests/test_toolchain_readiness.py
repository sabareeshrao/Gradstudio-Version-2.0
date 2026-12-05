import pytest
from toolchain_readiness import main, valid_media

def metadata(codec='pcm_s16le', rate='16000', channels=1, duration='1.0'):
    return {'streams': [{'codec_name': codec, 'sample_rate': rate, 'channels': channels}],
            'format': {'duration': duration}}

@pytest.mark.parametrize('data,expected', [
    (metadata(), True), (metadata(rate='48000'), False),
    (metadata(channels=2), False), (metadata(duration='2.0'), False),
    (metadata(codec='mp3'), False),
])
def test_media_contract(data, expected):
    assert valid_media(data) is expected

def test_missing_tool_returns_failure(capsys):
    def unavailable(args):
        raise FileNotFoundError('inert-local-path')
    assert main(unavailable) == 1
    assert capsys.readouterr().out.strip() == '{"status": "failed"}'
