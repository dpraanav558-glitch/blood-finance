"""Finance that shows its work.

    from blood_finance import finance
    print(finance.emi(loan="10,00,000", percent=9, months=12))

Every number is worked out in decimals by one small core that ships inside this
package. Nothing is sent anywhere.
"""

from ._api import FinanceError, Result, calculate, catalog, finance

__version__ = "1.1.0"

__all__ = ["FinanceError", "Result", "calculate", "catalog", "finance", "__version__"]
