// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract BANHMIDEX {

    string public name = "BANHMI DEX";

    address public owner;

    constructor() {
        owner = msg.sender;
    }
}