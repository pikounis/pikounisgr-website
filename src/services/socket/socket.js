import { Subject } from 'rxjs';
import { io } from 'socket.io-client';

const socketIoStream = (url, subscriptions, streamAction) => {
    const socket$ = new Subject();
    const socket = io(url, { reconnection: true });

    socket.on('connect', () => socket$.next(streamAction()));

    Object.entries(subscriptions).map(([subscriber, action]) => socket
        .on(subscriber, (msg) => msg && socket$.next(action.succeeded(msg))));

    // socket.io v3+ reports connection failures as 'connect_error'.
    socket.on('connect_error', (err) => socket$.error(streamAction.failed(err)));

    socket.on('disconnect', () => socket$.complete());

    return socket$;
};

export default socketIoStream;
