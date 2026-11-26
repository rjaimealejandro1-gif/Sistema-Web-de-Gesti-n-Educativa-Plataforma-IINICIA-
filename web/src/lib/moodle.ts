export interface MoodleConfig {
  baseUrl: string;
  restEndpoint: string;
  serviceShortname: string;
  token: string;
  testCourseCode: string;
  testCourseId: number;
}

export const MOODLE_CONFIG: MoodleConfig = {
  baseUrl: process.env.NEXT_PUBLIC_MOODLE_URL || 'http://localhost:8080',
  restEndpoint: process.env.NEXT_PUBLIC_MOODLE_REST_ENDPOINT || 'http://localhost:8080/webservice/rest/server.php',
  serviceShortname: process.env.NEXT_PUBLIC_MOODLE_SERVICE_SHORTNAME || 'iinicia_api',
  token: process.env.NEXT_PUBLIC_MOODLE_API_TOKEN || '05581f2c8ca2b9695a33a14d6fea86b4',
  testCourseCode: process.env.NEXT_PUBLIC_MOODLE_TEST_COURSE_CODE || 'WEB-101',
  testCourseId: Number(process.env.NEXT_PUBLIC_MOODLE_TEST_COURSE_ID || 2),
};

/**
 * Call Moodle REST API function via POST request
 */
export async function callMoodleApi<T = any>(
  wsfunction: string,
  params: Record<string, string | number | boolean> = {}
): Promise<{ success: boolean; data?: T; error?: string }> {
  try {
    const formData = new URLSearchParams();
    formData.append('wstoken', MOODLE_CONFIG.token);
    formData.append('moodlewsrestformat', 'json');
    formData.append('wsfunction', wsfunction);

    Object.entries(params).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    const response = await fetch(MOODLE_CONFIG.restEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Error HTTP Moodle (${response.status}): ${response.statusText}`,
      };
    }

    const data = await response.json();

    if (data && data.exception) {
      return {
        success: false,
        error: `Moodle Error [${data.errorcode || data.exception}]: ${data.message}`,
        data,
      };
    }

    return { success: true, data };
  } catch (err: any) {
    return {
      success: false,
      error: err.message || 'Error de conexión con el servidor Moodle',
    };
  }
}

/**
 * Test Moodle REST API connection
 */
export async function testMoodleConnection() {
  const result = await callMoodleApi('core_webservice_get_site_info');
  if (!result.success) {
    const courseResult = await callMoodleApi('core_course_get_courses', {
      'options[ids][0]': MOODLE_CONFIG.testCourseId,
    });
    if (courseResult.success) {
      return {
        connected: true,
        method: 'POST',
        service: MOODLE_CONFIG.serviceShortname,
        endpoint: MOODLE_CONFIG.restEndpoint,
        data: courseResult.data,
      };
    }
  }
  return {
    connected: result.success,
    method: 'POST',
    service: MOODLE_CONFIG.serviceShortname,
    endpoint: MOODLE_CONFIG.restEndpoint,
    data: result.data,
    error: result.error,
  };
}

/**
 * Get details for a specific course by Moodle ID
 */
export async function getMoodleCourse(courseId: number = MOODLE_CONFIG.testCourseId) {
  return await callMoodleApi('core_course_get_courses', {
    'options[ids][0]': courseId,
  });
}

/**
 * Get contents (modules/topics) for a course by Moodle ID
 */
export async function getMoodleCourseContents(courseId: number = MOODLE_CONFIG.testCourseId) {
  return await callMoodleApi('core_course_get_contents', {
    courseid: courseId,
  });
}
