import counterSaga from "./counterSaga";
import usersSaga from "./usersSaga";
import { all } from 'redux-saga/effects';

// Root saga that combines all sagas
export default function* rootSaga() {
  yield all([
    counterSaga(),
    usersSaga(),
  ]);
}