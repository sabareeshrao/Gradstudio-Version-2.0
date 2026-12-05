import io
import tempfile
import tomllib
import unittest
from contextlib import redirect_stdout
from pathlib import Path

from generative_ai_studio import __version__
from generative_ai_studio.cli import main


class CliTests(unittest.TestCase):
    def test_startup(self):
        output = io.StringIO()
        with redirect_stdout(output):
            result = main([])
        self.assertEqual(result, 0)
        self.assertEqual(output.getvalue().strip(), "Generative AI Studio ready.")

    def test_version(self):
        output = io.StringIO()
        with redirect_stdout(output), self.assertRaises(SystemExit) as exit_info:
            main(["--version"])
        self.assertEqual(exit_info.exception.code, 0)
        self.assertEqual(output.getvalue().strip(), f"Generative AI Studio {__version__}")

    def test_metadata_version(self):
        root = Path(__file__).resolve().parents[1]
        with (root / "pyproject.toml").open("rb") as stream:
            metadata = tomllib.load(stream)
        self.assertEqual(metadata["project"]["version"], __version__)

    def test_prepare_data_command(self):
        with tempfile.TemporaryDirectory() as directory:
            output = io.StringIO()
            with redirect_stdout(output):
                status = main(["prepare-data", "--output", directory, "--seed", "42"])
            self.assertEqual(status, 0)
            self.assertTrue((Path(directory) / "manifest.json").is_file())
            self.assertIn("images_train: 48", output.getvalue())
