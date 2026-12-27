import {useQuery} from '@tanstack/react-query';
import {getCaptureList} from '../api/captureList-api';

export const CAPTURE_LIST_QUERY_KEY = ['videos'];

const useCaptureListQuery = () => {
    return useQuery({
        queryKey: CAPTURE_LIST_QUERY_KEY,
        queryFn: getCaptureList,
        refetchInterval: 8000, // Refetch every 8 seconds  
    })
}

export default useCaptureListQuery;