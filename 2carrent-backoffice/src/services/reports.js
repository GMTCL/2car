import axios from 'axios';

export const serviceGetReports = (params) => {
  const queryParams = {
    startDate: params.startDate || undefined,
    endDate: params.endDate || undefined,
    reportType: params.reportType || 'rentals',
    carType: params.carType === 'all' ? undefined : params.carType
  };
  
  return axios.get(`${process.env.NEXT_PUBLIC_API_URL}/reports`, {
    params: queryParams,
    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
  });
};

export const serviceExportReport = (params, format = 'excel') => {
  const queryParams = {
    startDate: params.startDate || undefined,
    endDate: params.endDate || undefined,
    reportType: params.reportType || 'rentals',
    carType: params.carType === 'all' ? undefined : params.carType,
    format
  };
  
  return axios.get(`${process.env.NEXT_PUBLIC_API_URL}/reports/export`, {
    params: queryParams,
    responseType: 'blob',  // สำคัญสำหรับการดาวน์โหลดไฟล์
    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
  });
};