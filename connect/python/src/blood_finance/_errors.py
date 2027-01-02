class FinanceError(ValueError):
    """A calculation that is refused. The message is the reason in words.

    ``input`` is the name of the input at fault, when one input is, and else None.
    ``function`` is the name of the function, when there is one.
    """

    def __init__(self, message, input=None, function=None):
        super().__init__(message)
        self.input = input
        self.function = function
