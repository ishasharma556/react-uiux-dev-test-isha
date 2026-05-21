import React from 'react'
import clsx from 'clsx'

function Skeleton({ className }) {
    return (
        <div
            className={clsx(
                'animate-pulse rounded-xl',
                'bg-gray-200 dark:bg-gray-700',
                className
            )}
            aria-hidden="true"
        />
    )
}

export default Skeleton