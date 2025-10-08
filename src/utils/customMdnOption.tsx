import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import request from './request';
import { setMDMData } from '../redux/MdMReducers';

interface Option {
  value: string;
  label: string;
}

const optionsCache: Record<string, Option[]> = {};
   
export const customMdnOption = (
  urlPath: string,
  mdmPayload: unknown,
  isRTL: any,
) => {
  const [options, setOptions] = useState<Option[]>(optionsCache[urlPath] || []);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const dispatch = useDispatch();

  const fetchMdnData = async () => {
    const url = `http://dev.dufaa.saudia.host:8080/Dufaafinance/api/master?requestType=master&locale=${isRTL}&tableId=${urlPath}`;
    // const url = `http://uat.dufaa.saudia.host:8082/Dufaafinance/api/master?requestType=master&locale=${isRTL}&tableId=${urlPath}`;

    try {
      setLoading(true);
      const response = await request.get(url);
      const result = response.data;

      dispatch(setMDMData({ key: urlPath, data: result }));

      // Handle the nested data structure
      let optionsArray: Option[] = [];

      if (result && result.data && Array.isArray(result.data)) {
        // If data is an array of objects with code and description
        optionsArray = result.data.map((item: any) => ({
          value: item.code,
          label: item.description,
        }));
      } else if (result && typeof result === 'object') {
        // If it's a flat object structure
        optionsArray = Object.keys(result).map((key: string) => ({
          value: key,
          label: result[key] as string,
        }));
      }

      const filteredOptions = filterAndTrim(optionsArray, isRTL);

      // Cache the options
      optionsCache[urlPath] = filteredOptions;
      setOptions(filteredOptions);
    } catch (err) {
      console.error('Error fetching data for', urlPath, err);
      setError('Failed to fetch data');
      console.log(err?.response?.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!optionsCache[urlPath]) {
      fetchMdnData();
    }
  }, [urlPath]);

  return { options, error, loading };
};

interface DataItem {
  value: string;
  label: string;
}

export const filterAndTrim = (arr: DataItem[], trimAR = false) => {
  if (trimAR) {
    return arr
      .filter(item => !item.value.endsWith('_EN'))
      .map(item => {
        if (trimAR && item.value.endsWith('_AR')) {
          return {
            ...item,
            value: item.value.slice(0, -3),
          };
        }
        return item;
      });
  } else {
    return arr
      .filter(item => !item.value.endsWith('_AR'))
      .map(item => {
        if (!trimAR && item.value.endsWith('_EN')) {
          return {
            ...item,
            value: item.value.slice(0, -3),
          };
        }
        return item;
      });
  }
};
