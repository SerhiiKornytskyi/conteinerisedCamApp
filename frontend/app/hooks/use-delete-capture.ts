import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCapture } from '../api/captureList-api';
import { CAPTURE_LIST_QUERY_KEY } from './use-captureList';

const useDeleteCapture = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteCapture,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: CAPTURE_LIST_QUERY_KEY }),
    });
};

export default useDeleteCapture;
