
import React, { useState } from 'react';
import { Button, Modal, Text } from '@mantine/core';
import { ImBin2 } from 'react-icons/im';

type Props = {
    show: boolean,
    onCloseClick: () => any,
    deleteFn: () => Promise<any>

}

export default function DeleteConfirmModal({ show, onCloseClick, deleteFn }: Props) {

    const handleDelete = async () => {
        await deleteFn()
        onCloseClick()
    };

    return (
        <Modal
            centered
            opened={show}
            onClose={() => onCloseClick()}
        // title="Confirm Delete"
        >
            <div className='grid justify-center gap-4'>
                <div className='flex justify-center'>
                    <ImBin2 className='text-7xl text-red-600' />
                </div>
                <p>Are you sure you want to delete this item?</p>
                <div className='flex justify-center gap-2'>
                    <Button color="red" onClick={handleDelete}>Delete</Button>
                    <Button onClick={() => onCloseClick()}>Cancel</Button>
                </div>
            </div>
        </Modal>
    );
}

