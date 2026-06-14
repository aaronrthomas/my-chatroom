import { ListAllUsersData, CreateRoomData, CreateRoomVariables, JoinRoomData, JoinRoomVariables, SendMessageData, SendMessageVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useListAllUsers(options?: useDataConnectQueryOptions<ListAllUsersData>): UseDataConnectQueryResult<ListAllUsersData, undefined>;
export function useListAllUsers(dc: DataConnect, options?: useDataConnectQueryOptions<ListAllUsersData>): UseDataConnectQueryResult<ListAllUsersData, undefined>;

export function useCreateRoom(options?: useDataConnectMutationOptions<CreateRoomData, FirebaseError, CreateRoomVariables>): UseDataConnectMutationResult<CreateRoomData, CreateRoomVariables>;
export function useCreateRoom(dc: DataConnect, options?: useDataConnectMutationOptions<CreateRoomData, FirebaseError, CreateRoomVariables>): UseDataConnectMutationResult<CreateRoomData, CreateRoomVariables>;

export function useJoinRoom(options?: useDataConnectMutationOptions<JoinRoomData, FirebaseError, JoinRoomVariables>): UseDataConnectMutationResult<JoinRoomData, JoinRoomVariables>;
export function useJoinRoom(dc: DataConnect, options?: useDataConnectMutationOptions<JoinRoomData, FirebaseError, JoinRoomVariables>): UseDataConnectMutationResult<JoinRoomData, JoinRoomVariables>;

export function useSendMessage(options?: useDataConnectMutationOptions<SendMessageData, FirebaseError, SendMessageVariables>): UseDataConnectMutationResult<SendMessageData, SendMessageVariables>;
export function useSendMessage(dc: DataConnect, options?: useDataConnectMutationOptions<SendMessageData, FirebaseError, SendMessageVariables>): UseDataConnectMutationResult<SendMessageData, SendMessageVariables>;
