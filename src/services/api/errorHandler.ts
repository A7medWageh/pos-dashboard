import { AxiosError } from 'axios';
import { ApiError } from './types';

export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof AxiosError) {
    const responseData = error.response?.data;
    if (responseData && typeof responseData === 'object' && 'message' in responseData) {
      const body = 'body' in responseData ? responseData.body : undefined;
      return {
        success: false,
        message: String(responseData.message),
        errors: responseData.errors,
        body,
        statusCode: error.response?.status || 500,
      };
    }

    if (error.response?.status === 401) {
      return {
        success: false,
        message: 'انتهت صلاحية الجلسة، يرجى تسجيل الدخول مرة أخرى.',
        statusCode: 401,
      };
    }

    if (error.response?.status === 403) {
      return {
        success: false,
        message: 'ليس لديك الصلاحيات الكافية للقيام بهذا الإجراء.',
        statusCode: 403,
      };
    }

    if (error.response?.status === 404) {
      return {
        success: false,
        message: 'العنصر المطلوب غير موجود أو تم نقله.',
        statusCode: 404,
      };
    }

    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      return {
        success: false,
        message: 'استغرقت الاستجابة وقتاً أطول من المعتاد، يرجى إعادة المحاولة.',
        statusCode: 408,
      };
    }

    return {
      success: false,
      message: error.message || 'حدث خطأ في الاتصال بالخادم، يرجى المحاولة لاحقاً.',
      statusCode: error.response?.status || 500,
    };
  }

  if (error instanceof Error) {
    return {
      success: false,
      message: error.message,
      statusCode: 500,
    };
  }

  return {
    success: false,
    message: 'حدث خطأ غير متوقع، يرجى مراجعة الدعم الفني.',
    statusCode: 500,
  };
}

