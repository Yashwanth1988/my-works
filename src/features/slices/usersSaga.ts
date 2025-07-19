import { takeEvery, put, delay, call } from 'redux-saga/effects';
import { fetchUsersStart, fetchUsersSuccess, fetchUsersFailure,fetchUsersAsync } from './usersSlice';
import { fetchUsersApi } from '../../api/usersApi';

function* handleFetchUsers(): Generator<any, void, any> {
    try {
        yield put(fetchUsersStart());
        const response = yield call(fetchUsersApi) // Call the API to fetch users  
        console.log('Fetched users:', response);
        yield put(fetchUsersSuccess(response));
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        yield put(fetchUsersFailure(errorMessage));
    }
}


// Saga to handle fetching users
export default function* usersSaga() {
    yield takeEvery('users/fetchUsersAsync', handleFetchUsers);
}