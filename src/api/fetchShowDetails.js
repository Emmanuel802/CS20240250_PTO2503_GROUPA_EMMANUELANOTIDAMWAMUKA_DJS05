/**
 * @file Fetches detailed information for a specific podcast show by ID.
 */

/**
 * Fetches detailed show data including seasons and episodes from the API.
 * @async
 * @function fetchShowDetails
 * @param {string|number} showId - The unique ID of the show to fetch.
 * @param {Function} setShow - State setter function to update the show data object.
 * @param {Function} setError - State setter function to update the error message (string).
 * @param {Function} setLoading - State setter function to toggle the loading state (boolean).
 * @returns {Promise<void>} A promise that resolves when the fetch process completes.
 *
 * @example
 * fetchShowDetails(12345, setShow, setError, setLoading);
 */
export async function fetchShowDetails(showId, setShow, setError, setLoading) {
  try {
    setLoading(true);
    const response = await fetch(
      `https://podcast-api.netlify.app/id/${showId}`,
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const jsonData = await response.json();
    setShow(jsonData);
    setError(null);
  } catch (error) {
    console.error("Error fetching show details:", error);
    setError(error.message);
    setShow(null);
  } finally {
    setLoading(false);
  }
}
