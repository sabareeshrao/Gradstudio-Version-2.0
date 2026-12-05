import io
import unittest
from contextlib import redirect_stdout

from generative_ai_studio.cli import main


class CliTests(unittest.TestCase):
    def test_main_prints_startup_message(self):
        output = io.StringIO()
        with redirect_stdout(output):
            result = main()
        self.assertEqual(result, 0)
        self.assertEqual(output.getvalue().strip(), "Generative AI Studio ready.")

