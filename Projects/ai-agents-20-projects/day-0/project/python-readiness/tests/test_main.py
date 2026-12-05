import pytest

from main import is_ready


@pytest.mark.parametrize(
    "version, isolated, expected",
    [((3, 12), True, True), ((3, 12), False, False),
     ((3, 11), True, False), ((3, 13), True, False)],
)
def test_is_ready(version, isolated, expected):
    assert is_ready(version, isolated) is expected
