import { takeEvery, put, delay } from 'redux-saga/effects';
import { increment } from './counterSlice';

function* handleIncrementAsync() {
  yield delay(1000); // Simulate async operation
  yield put(increment());
}

export default function* counterSaga() {
  yield takeEvery('counter/incrementAsync', handleIncrementAsync);
}