// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract BANHMIRouter {

    address public owner;

    event Swap(
        address indexed user,
        uint amountIn,
        uint amountOut
    );

    constructor() {
        owner = msg.sender;
    }

    function swap(
        uint amountIn
    ) public {

        uint amountOut = amountIn;

        emit Swap(
            msg.sender,
            amountIn,
            amountOut
        );
    }
}