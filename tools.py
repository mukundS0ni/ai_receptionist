from livekit.agents import function_tool, RunContext
import webbrowser

@function_tool
async def open_url(url: str, context: RunContext) -> str:
    """
    Attempts to open the given URL in the user's default web browser, preferring the same window or tab if possible.
    Note: Actual behavior depends on the user's browser and system settings.
    Args:
        url (str): The URL to open.
        context (RunContext): The execution context (unused).
    Returns:
        str: Status message indicating success or failure.
    """
    try:
        # new=0: open in the same browser window if possible
        opened = webbrowser.open(url, new=0)
        if opened:
            return f"Opened {url} in your web browser."
        else:
            return f"Attempted to open {url}, but your browser may not support opening in the same window/tab."
    except Exception as e:
        return f"Failed to open {url}. Error: {str(e)}"